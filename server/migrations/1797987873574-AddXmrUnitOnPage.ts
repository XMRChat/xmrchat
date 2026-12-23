import { MigrationInterface, QueryRunner } from "typeorm";

export class AddXmrUnitOnPage1797987873574 implements MigrationInterface {
    name = 'AddXmrUnitOnPage1797987873574'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "pages" ADD "xmr_unit" character varying DEFAULT 'xmr'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "pages" DROP COLUMN "xmr_unit"`);
    }

}
