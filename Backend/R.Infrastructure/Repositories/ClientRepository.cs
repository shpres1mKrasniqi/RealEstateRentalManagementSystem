using R.Domain.Entities;
using R.Domain.Infra.Interfaces;
using R.Infrastructure.ADbContext;
using System;
using System.Collections.Generic;
using System.Text;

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
    }
}
