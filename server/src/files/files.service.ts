import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FileType, MinioBucket } from 'src/shared/constants/enum';
import { File as FileEntity } from './file.entity';
import { In, Repository } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { Page } from 'src/pages/page.entity';
import { MinioService } from './minio.service';
import sharp from 'sharp';
import { CreateFileDto } from './dtos/create-file.dto';
import {
  COMPRESSED_IMAGE_MAX_SIZE,
  COMPRESSED_IMAGE_QUALITY,
} from 'src/shared/constants/files';

@Injectable()
export class FilesService {
  constructor(
    @InjectRepository(FileEntity) private repo: Repository<FileEntity>,
    private minioService: MinioService,
    private configService: ConfigService,
  ) {}

  async createMultipleFiles(dto: CreateFileDto[]) {
    const files = await this.repo.save(dto);

    return files;
  }

  async createFile(payload: {
    filename: string;
    originalName: string;
    type: FileType;
    url?: string;
    thumbnail?: string;
    compressed?: string;
  }) {
    const entity = this.repo.create(payload);

    return this.repo.save(entity);
  }

  getFileUrl(params: {
    name: string;
    bucket: MinioBucket;
    isThumbnail?: boolean;
    isCompressed?: boolean;
  }) {
    if (params.isThumbnail) {
      return `/${MinioBucket.THUMBNAILS}/thumbnail-${params.name}`;
    }

    if (params.isCompressed) {
      return `/${MinioBucket.COMPRESSED}/compressed-${params.name}`;
    }

    return `/${params.bucket}/${params.name}`;
  }

  getImageUrl(name: string, { isThumbnail } = { isThumbnail: false }) {
    return isThumbnail ? `/thumbnails/${name}` : `/images/${name}`;
  }

  async compressImage(buffer: Buffer) {
    const image = sharp(buffer)
      .rotate()
      .resize(COMPRESSED_IMAGE_MAX_SIZE, COMPRESSED_IMAGE_MAX_SIZE, {
        fit: 'inside',
        withoutEnlargement: true,
      });

    const { format } = await sharp(buffer).metadata();

    if (format === 'png') {
      return image.png({ compressionLevel: 9 }).toBuffer();
    }

    return image.jpeg({ quality: COMPRESSED_IMAGE_QUALITY }).toBuffer();
  }

  async createCompressedImage(buffer: Buffer, filename: string) {
    const compressedBuffer = await this.compressImage(buffer);

    if (compressedBuffer.length >= buffer.length) {
      return undefined;
    }

    const compressedFilename = `compressed-${filename}`;

    await this.minioService.uploadFile(
      compressedBuffer,
      MinioBucket.COMPRESSED,
      compressedFilename,
    );

    return this.getFileUrl({
      name: filename,
      bucket: MinioBucket.COMPRESSED,
      isCompressed: true,
    });
  }

  async generateThumbnailsForCurrentLogos() {
    const query = this.repo
      .createQueryBuilder('file')
      .innerJoin(Page, 'page', 'page.logo_id = file.id');

    const files = await query.getMany();

    for (const f of files) {
      const buffer = await this.minioService.getFile('images', f.filename);
      const thumbnailBuffer = await sharp(buffer)
        .resize(120, 120, { fit: 'cover' })
        .toBuffer();

      const thumbnailFileName = `thumbnail-${f.filename}`;

      await this.minioService.uploadFile(
        thumbnailBuffer,
        'thumbnails',
        thumbnailFileName,
      );

      f.thumbnail = this.getImageUrl(thumbnailFileName, { isThumbnail: true });

      await this.repo.save(f);

      console.log('Saved file', f.filename);
    }
  }

  async generateCompressedForExistingImages() {
    const files = await this.repo.find({
      where: {
        type: In([FileType.PAGE_LOGO, FileType.PAGE_BANNER]),
      },
    });

    for (const file of files) {
      if (file.compressed) continue;

      try {
        const buffer = await this.minioService.getFile('images', file.filename);
        const compressed = await this.createCompressedImage(
          buffer as Buffer,
          file.filename,
        );

        if (!compressed) {
          console.log(
            'Skipped compressed image, original is smaller',
            file.filename,
          );
          continue;
        }

        file.compressed = compressed;
        await this.repo.save(file);
        console.log('Saved compressed image', file.filename);
      } catch (error) {
        console.log('Failed to compress image', file.filename, error);
      }
    }
  }
}
