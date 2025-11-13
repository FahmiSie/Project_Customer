/*
  Warnings:

  - You are about to drop the column `deskripsi` on the `menu` table. All the data in the column will be lost.
  - You are about to drop the column `harga` on the `menu` table. All the data in the column will be lost.
  - You are about to alter the column `category` on the `menu` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `Enum(EnumId(1))`.
  - Added the required column `description` to the `Menu` table without a default value. This is not possible if the table is not empty.
  - Added the required column `price` to the `Menu` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `menu` DROP COLUMN `deskripsi`,
    DROP COLUMN `harga`,
    ADD COLUMN `description` VARCHAR(191) NOT NULL,
    ADD COLUMN `price` DOUBLE NOT NULL,
    MODIFY `category` ENUM('MINUMAN', 'MAKANAN') NOT NULL;
