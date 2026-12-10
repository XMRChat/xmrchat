import { MigrationInterface, QueryRunner } from "typeorm";

export class AddExpiryRemindersSentOnPatronMembership1796159574189 implements MigrationInterface {
    name = 'AddExpiryRemindersSentOnPatronMembership1796159574189'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "patron_memberships" ADD "expiry_reminder_sent" boolean NOT NULL DEFAULT false`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "patron_memberships" DROP COLUMN "expiry_reminder_sent"`);
    }

}
