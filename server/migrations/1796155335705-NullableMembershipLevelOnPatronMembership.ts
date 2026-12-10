import { MigrationInterface, QueryRunner } from "typeorm";

export class NullableMembershipLevelOnPatronMembership1796155335705 implements MigrationInterface {
    name = 'NullableMembershipLevelOnPatronMembership1796155335705'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "patron_memberships" DROP CONSTRAINT "FK_047a1412fc54e3b9dc7150567e4"`);
        await queryRunner.query(`ALTER TABLE "patron_memberships" ALTER COLUMN "membership_level_id" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "patron_memberships" ADD CONSTRAINT "FK_047a1412fc54e3b9dc7150567e4" FOREIGN KEY ("membership_level_id") REFERENCES "membership_levels"("id") ON DELETE SET NULL ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "patron_memberships" DROP CONSTRAINT "FK_047a1412fc54e3b9dc7150567e4"`);
        await queryRunner.query(`ALTER TABLE "patron_memberships" ALTER COLUMN "membership_level_id" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "patron_memberships" ADD CONSTRAINT "FK_047a1412fc54e3b9dc7150567e4" FOREIGN KEY ("membership_level_id") REFERENCES "membership_levels"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
