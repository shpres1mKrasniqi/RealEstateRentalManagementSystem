using Microsoft.EntityFrameworkCore;
using Microsoft.Identity.Client;
using R.Domain.Entities;
using R.Domain.Infra.Interfaces;
using R.Infrastructure.ApDbContext;
using System;
using System.Collections.Generic;
using System.Text;

namespace R.Infrastructure.Repositories
{
    public class PropertyReviewRepository : IPropertyReviewRepository
    {

        private readonly AppDbContext _context;

        public PropertyReviewRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<Rating> CreateRatingAsync(Rating rating)
        {
            _context.Ratings.Add(rating);
            await _context.SaveChangesAsync();
            return rating;
        }

        public async Task<IEnumerable<Rating>> GetRatingsByPropertyIdAsync(int propertyId)
        {
            return await _context.Ratings
    .Where(r => r.PropertyId == propertyId)
    .Include(r => r.Client)
        .ThenInclude(c => c.User)   
    .Include(r => r.Property)
    .OrderByDescending(r => r.CreatedAt)
    .ToListAsync();

        }

        public async Task<IEnumerable<Rating>> GetRatingsByClientIdAsync(int clientId)
        {
            return await _context.Ratings
    .Where(r => r.ClientId == clientId)
    .Include(r => r.Property)
    .Include(r => r.Client)
        .ThenInclude(c => c.User)  
    .OrderByDescending(r => r.CreatedAt)
    .ToListAsync();

        }

        public async Task<Rating?> GetRatingByIdAsync(int id)
        {
            return await _context.Ratings
    .Include(r => r.Property)
    .Include(r => r.Client)
        .ThenInclude(c => c.User) 
    .FirstOrDefaultAsync(r => r.Id == id);

        }
        public async Task<Rating> GetRatingByPropertyAndClientAsync(int propertyId, int clientId)
        {
            return await _context.Ratings
        .Include(r => r.Client)
            .ThenInclude(c => c.User)
        .Include(r => r.Property)
        .FirstOrDefaultAsync(r => r.PropertyId == propertyId && r.ClientId == clientId);
        }
        
        public async Task UpdateRating(Rating rating)
        {
            _context.Ratings.Update(rating);
            await _context.SaveChangesAsync();
        }
        public async Task DeleteRatingAsync(int id)
        {
            var rating = await _context.Ratings.FindAsync(id);
            if (rating != null)
            {
                _context.Ratings.Remove(rating);
                await _context.SaveChangesAsync();
            }
        }
        public async Task<double> GetAverageRatingAsync(int propertyId)
        {
            var average = await _context.Ratings
                .Where(r => r.PropertyId == propertyId)
                .AverageAsync(r =>(double?) r.Score) ?? 0;

            return Math.Round(average, 1);
        }
        public async Task<int> GetRatingCountAsync(int propertyId)
        {
            return await _context.Ratings
                .Where(r => r.PropertyId == propertyId)
                .CountAsync();
        }
    }

}
