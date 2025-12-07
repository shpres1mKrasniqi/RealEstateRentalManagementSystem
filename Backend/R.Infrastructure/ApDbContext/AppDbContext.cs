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

        public DbSet<Rating> Ratings { get; set; }
        public DbSet<Contract> Contracts { get; set; }
        public DbSet<Payment> Payments { get; set; }  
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
                .WithMany()
                .HasForeignKey(a => a.ClientId)
                .OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<Contract>()
    .HasOne(c => c.Client)
    .WithMany(c => c.Contracts)
    .HasForeignKey(c => c.ClientId)
    .OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<Contract>()
    .HasOne(c => c.Owner)
    .WithMany(o => o.Contracts)
    .HasForeignKey(c => c.OwnerId)
    .OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<Contract>()
    .HasOne(c => c.Application)
    .WithMany(a => a.Contracts)
    .HasForeignKey(c => c.ApplicationId)
    .OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<Rating>()
    .HasOne(r => r.Property)
    .WithMany(p => p.Ratings)
    .HasForeignKey(r => r.PropertyId)
    .OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<Rating>()
                .HasOne(r => r.Client)
                .WithMany(c => c.Ratings)
                .HasForeignKey(r => r.ClientId)
                .HasForeignKey(r => r.ClientId)
                .OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<Payment>()
                .HasOne(p => p.Contract)
                .WithMany()
                .HasForeignKey(p => p.ContractId)
                .OnDelete(DeleteBehavior.Cascade);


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
