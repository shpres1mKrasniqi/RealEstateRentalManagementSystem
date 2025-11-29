using Microsoft.EntityFrameworkCore;
using R.Domain.Entities;
using R.Domain.Infra.Interfaces;
using R.Infrastructure.ApDbContext;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace R.Infrastructure.Repositories
{
    public class ContractRepository : IContractRepository
    {
        private readonly AppDbContext _context;

        public ContractRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<Contract> AddAsync(Contract contract)
        {
            _context.Contracts.Add(contract);
            await _context.SaveChangesAsync();
            return contract;
        }

        public async Task<Contract?> GetByIdAsync(int id)
        {
            return await _context.Contracts
                .Include(c => c.Application)
                    .ThenInclude(a => a.Property)
                        .ThenInclude(p => p.Owner)
                            .ThenInclude(o => o.User)
                .Include(c => c.Application)
                    .ThenInclude(a => a.Client)
                        .ThenInclude(cl => cl.User)
                .FirstOrDefaultAsync(c => c.Id == id);
        }

        public async Task<IEnumerable<Contract>> GetByClientIdAsync(int clientId)
        {
            return await _context.Contracts
                .Include(c => c.Application)
                    .ThenInclude(a => a.Property)
                .Include(c => c.Application)
                    .ThenInclude(a => a.Client)
                        .ThenInclude(cl => cl.User)
                .Where(c => c.ClientId == clientId)
                .ToListAsync();
        }

        public async Task<IEnumerable<Contract>> GetByOwnerIdAsync(int ownerId)
        {
            return await _context.Contracts
                .Include(c => c.Application)
                    .ThenInclude(a => a.Property)
                .Include(c => c.Application)
                    .ThenInclude(a => a.Client)
                        .ThenInclude(cl => cl.User)
                .Where(c => c.OwnerId == ownerId)
                .ToListAsync();
        }

        public async Task UpdateAsync(Contract contract)
        {
            _context.Contracts.Update(contract);
            await _context.SaveChangesAsync();
        }

        public async Task<bool> ExistsForApplicationAsync(int applicationId)
        {
            return await _context.Contracts.AnyAsync(c => c.ApplicationId == applicationId);
        }
    }
}