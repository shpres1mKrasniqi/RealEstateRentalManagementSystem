using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace R.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class Kontraktimi : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "ClientSignature",
                table: "Contracts",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "OwnerSignature",
                table: "Contracts",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "ClientSignature",
                table: "Contracts");

            migrationBuilder.DropColumn(
                name: "OwnerSignature",
                table: "Contracts");
        }
    }
}
