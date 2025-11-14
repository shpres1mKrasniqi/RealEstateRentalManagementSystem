using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;
using R.Infrastructure.ADbContext;
using System;
using System.Collections.Generic;
using System.Text;

namespace R.Infrastructure.Persistence
{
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

