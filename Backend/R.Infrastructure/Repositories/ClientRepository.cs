using Microsoft.EntityFrameworkCore;
using R.Domain.Entities;
using R.Domain.Infra.Interfaces;
using R.Infrastructure.ApDbContext;
using System;
using System.Collections.Generic;
using System.Text;
using System.Threading.Tasks;

namespace R.Infrastructure.Repositories
{
    public class ClientRepository : IClientRepository
    {

        private readonly AppDbContext _context;

        public ClientRepository(AppDbContext context) => _context = context;


        public async Task AddAsync(Client client)
        {
            await _context.Clients.AddAsync(client);
        }

        public async Task<Client?> GetByUserIdAsync(int userId)
        {
            return await _context.Clients.FirstOrDefaultAsync(c => c.UserId == userId);
        }
        public async Task<Client> GetByIdAsync(int clientId)
        {
            return await _context.Clients
                .Include(c => c.User)
                .FirstOrDefaultAsync(c => c.ClientId == clientId);
        }
    }
}
