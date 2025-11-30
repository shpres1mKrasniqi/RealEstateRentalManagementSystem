using Microsoft.EntityFrameworkCore;
using R.Domain.Entities;
using R.Domain.Enums;
using R.Domain.Infra.Interfaces;
using R.Infrastructure.ApDbContext;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace R.Infrastructure.Repositories
{
    public class ApplicationRepository : IApplicationRepository
    {
        private readonly AppDbContext _context;

        public ApplicationRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<Application> AddAsync(Application application)
        {
            _context.Applications.Add(application);
            await _context.SaveChangesAsync();
            return application;
        }

        public async Task<Application?> GetByIdAsync(int id)
        {
            return await _context.Applications
                .Include(a => a.Property)
                .Include(a => a.Client)
                    .ThenInclude(c => c.User)
                .FirstOrDefaultAsync(a => a.Id == id);
        }

        public async Task<IEnumerable<Application>> GetByClientIdAsync(int clientId)
        {
            return await _context.Applications
                .Include(a => a.Property)
                .Include(a => a.Client)
                    .ThenInclude(c => c.User)
                .Where(a => a.ClientId == clientId)
                .ToListAsync();
        }

        public async Task<IEnumerable<Application>> GetByOwnerIdAsync(int ownerId)
        {
            return await _context.Applications
                .Include(a => a.Property)
                .Include(a => a.Client)
                    .ThenInclude(c => c.User)
                .Where(a => a.Property.OwnerId == ownerId)
                .ToListAsync();
        }

        public async Task UpdateAsync(Application application)
        {
            _context.Applications.Update(application);
            await _context.SaveChangesAsync();
        }

        public async Task<bool> ExistsAsync(int propertyId, int clientId)
        {
            return await _context.Applications.AnyAsync(a => a.PropertyId == propertyId && a.ClientId == clientId);
        }

        public async Task<IEnumerable<Application>> GetAcceptedByOwnerId(int ownerId)
        {
            return await _context.Applications
                .Include(a => a.Client)
                    .ThenInclude(c => c.User)
                .Include(a => a.Property)
                .Where(a => a.Property.OwnerId == ownerId && a.Status == ApplicationStatus.Accepted)
                .ToListAsync();
        }


    }
}
