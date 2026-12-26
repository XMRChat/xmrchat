import { MigrationInterface, QueryRunner } from "typeorm";

export class AddCompressedToFile1798309402450 implements MigrationInterface {
    name = 'AddCompressedToFile1798309402450'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "files" ADD "compressed" character varying`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "files" DROP COLUMN "compressed"`);
    }

}
