using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;
using R.Domain.Entities;

namespace R.Infrastructure.ApDbContext
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options)
            : base(options)
        {
        }

        public DbSet<User> Users { get; set; }
        public DbSet<Role> Roles { get; set; }
        public DbSet<Owner> Owners { get; set; }
        public DbSet<Client> Clients { get; set; }
        public DbSet<RefreshToken> RefreshTokens { get; set; }
        public DbSet<Property> Properties { get; set; }
        public DbSet<Application> Applications { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
            modelBuilder.ApplyConfigurationsFromAssembly(typeof(AppDbContext).Assembly);

            modelBuilder.Entity<Role>().HasData(
               new Role { Id = 1, Name = "Admin" },
               new Role { Id = 2, Name = "Owner" },
               new Role { Id = 3, Name = "Client" }
           );

            modelBuilder.Entity<RefreshToken>()
                .HasOne(r => r.User)
                .WithMany(u => u.RefreshTokens)
                .HasForeignKey(r => r.UserId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<User>()
                .HasOne(u => u.Role)
                .WithMany(r => r.Users)
                .HasForeignKey(r => r.RoleId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<Owner>()
                .HasOne(o => o.User)
                .WithOne(u => u.Owner)
                .HasForeignKey<Owner>(o => o.UserId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<Client>()
                .HasOne(c => c.User)
                .WithOne(u => u.Client)
                .HasForeignKey<Client>(c => c.UserId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<Application>()
                .HasOne(a => a.Property)
                .WithMany() // Assuming Property doesn't have a collection of Applications yet, or we don't need to navigate that way explicitly
                .HasForeignKey(a => a.PropertyId)
                .OnDelete(DeleteBehavior.Cascade); // If property is deleted, applications are deleted

            modelBuilder.Entity<Application>()
                .HasOne(a => a.Client)
                .WithMany() // Assuming Client doesn't have a collection of Applications yet
                .HasForeignKey(a => a.ClientId)
                .OnDelete(DeleteBehavior.Restrict); // Prevent deleting client if they have applications, or use Cascade if preferred. Let's use Restrict to be safe or Cascade? Usually Cascade for Client deletion is fine. Let's stick to Cascade for simplicity.

        }
    }

    public class AppDbContextFactory : IDesignTimeDbContextFactory<AppDbContext>
    {
        public AppDbContext CreateDbContext(string[] args)
        {
            var optionsBuilder = new DbContextOptionsBuilder<AppDbContext>();

            optionsBuilder.UseSqlServer("Server=.;Database=RealEstateManag;Trusted_Connection=True;TrustServerCertificate=True;");

            return new AppDbContext(optionsBuilder.Options);
        }
    }
}
