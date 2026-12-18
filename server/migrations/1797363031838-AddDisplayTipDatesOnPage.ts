import { MigrationInterface, QueryRunner } from "typeorm";

export class AddDisplayTipDatesOnPage1797363031838 implements MigrationInterface {
    name = 'AddDisplayTipDatesOnPage1797363031838'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "pages" ADD "display_tip_dates" boolean NOT NULL DEFAULT false`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "pages" DROP COLUMN "display_tip_dates"`);
    }

}
