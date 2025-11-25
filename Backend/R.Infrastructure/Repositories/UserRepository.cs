using Microsoft.EntityFrameworkCore;
using R.Domain.Entities;
using R.Domain.Infra.Interfaces;
using R.Infrastructure.ApDbContext;
using System;
using System.Collections.Generic;
using System.Text;

namespace R.Infrastructure.Repositories
{
    public class UserRepository : IUserRepository
    {
        private readonly AppDbContext _context;
        public UserRepository(AppDbContext context) => _context = context;

        public async Task AddAsync(User user) => await _context.Users.AddAsync(user);

        public async Task<User> GetByEmailAsync(string email) =>
            await _context.Users.Include(u => u.Role)
                                .FirstOrDefaultAsync(u => u.Email == email);

        public async Task<User> GetByIdAsync(int id) =>
            await _context.Users.Include(u => u.Role)
                                .FirstOrDefaultAsync(u => u.Id == id);

        public async Task<bool> EmailExistsAsync(string email) =>
            await _context.Users.AnyAsync(u => u.Email == email);
    }
}
