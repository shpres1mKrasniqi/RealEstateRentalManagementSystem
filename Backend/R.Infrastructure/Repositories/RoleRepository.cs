using Microsoft.EntityFrameworkCore;
using R.Domain.Entities;
using R.Domain.Infra.Interfaces;
using R.Infrastructure.ApDbContext;

namespace R.Infrastructure.Repositories
{
    public class RoleRepository : IRoleRepositry
    {
        private readonly AppDbContext 
            _context;

        public RoleRepository(AppDbContext context) => _context = context;


        public Task<bool> ExistsAsync(int roleId) =>
             _context.Roles.AnyAsync(r => r.Id == roleId);

        public Task<Role> GetByIdAsync(int id) =>
             _context.Roles.FirstOrDefaultAsync(r => r.Id == id);

        public async Task<Role> GetByNameAsync(string name)
        {
            return await _context.Roles.FirstOrDefaultAsync(r => r.Name == name);
        }
    }
}
