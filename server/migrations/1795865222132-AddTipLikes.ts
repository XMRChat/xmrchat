import { MigrationInterface, QueryRunner } from "typeorm";

export class AddTipLikes1795865222132 implements MigrationInterface {
    name = 'AddTipLikes1795865222132'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "tip_likes" ("id" SERIAL NOT NULL, "target_type" character varying NOT NULL, "target_id" integer NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "patron_id" uuid NOT NULL, "tip_id" integer NOT NULL, CONSTRAINT "UQ_tip_likes_patron_target" UNIQUE ("patron_id", "target_type", "target_id"), CONSTRAINT "PK_ec4868fa7d10559f556811f3206" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "tip_likes" ADD CONSTRAINT "FK_f8e4abbaed54ac15de3ae8c18f7" FOREIGN KEY ("patron_id") REFERENCES "patrons"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "tip_likes" ADD CONSTRAINT "FK_9d1d1d7c313ae1baad9f22d4302" FOREIGN KEY ("tip_id") REFERENCES "tips"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "tip_likes" DROP CONSTRAINT "FK_9d1d1d7c313ae1baad9f22d4302"`);
        await queryRunner.query(`ALTER TABLE "tip_likes" DROP CONSTRAINT "FK_f8e4abbaed54ac15de3ae8c18f7"`);
        await queryRunner.query(`DROP TABLE "tip_likes"`);
    }

}
