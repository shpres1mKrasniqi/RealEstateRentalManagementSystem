using R.Domain.Entities;
using R.Domain.Infra.Interfaces;
using R.Infrastructure.ApDbContext;
using Microsoft.EntityFrameworkCore;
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

        public async Task<Owner> GetByUserIdAsync(int userId)
        {
            return await _context.Owners.FirstOrDefaultAsync(o => o.UserId == userId);
        }

        public async Task<IEnumerable<Owner>> GetAllOwnersAsync()
        {
            return await _context.Owners.Include(o => o.User).ToListAsync();
        }
        public async Task<Owner> GetByIdAsync(int ownerId)
        {
            return await _context.Owners
                .Include(o => o.User)
                .FirstOrDefaultAsync(o => o.OwnerId == ownerId);
        }


    }
}
