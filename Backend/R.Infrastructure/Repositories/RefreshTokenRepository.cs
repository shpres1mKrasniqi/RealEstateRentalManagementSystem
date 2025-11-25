using Microsoft.EntityFrameworkCore;
using R.Domain.Entities;
using R.Domain.Infra.Interfaces;
using R.Infrastructure.ApDbContext;
using System;
using System.Collections.Generic;
using System.Text;

namespace R.Infrastructure.Repositories
{
    public class RefreshTokenRepository : IRefreshTokenRepositry
    {

        private readonly AppDbContext _context;

        public RefreshTokenRepository(AppDbContext context) => _context = context;

        public async Task AddAsync(RefreshToken refreshToken) =>
            await _context.AddAsync(refreshToken);


        public async Task<RefreshToken> GetByTokenAsync(string token) =>
            await _context.RefreshTokens.Include(t => t.User)
            .ThenInclude(u => u.Role)
            .FirstOrDefaultAsync(t => t.Token == token);

        public async Task UpdateAsync(RefreshToken token) =>
            _context.RefreshTokens.Update(token);
    }
}
