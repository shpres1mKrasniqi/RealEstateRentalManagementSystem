using R.Domain.Entities;
using R.Domain.Infra.Interfaces;
using R.Infrastructure.ADbContext;
using System;
using System.Collections.Generic;
using System.Text;

namespace R.Infrastructure.Repositories
{
    public class OwnerRepository : IOwnerRepository
    {

        private readonly AppDbContext _context;

        public OwnerRepository(AppDbContext context) => _context = context;


        public async Task AddAsync(Owner owner)
        {
            await _context.Owners.AddAsync(owner);

        }

    }
}
