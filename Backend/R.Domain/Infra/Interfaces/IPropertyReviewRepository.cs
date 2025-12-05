using R.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Text;

namespace R.Domain.Infra.Interfaces
{
    public interface IPropertyReviewRepository
    {
        Task<Rating> CreateRatingAsync(Rating rating);

        Task<IEnumerable<Rating>> GetRatingsByPropertyIdAsync(int propertyId);

        Task<IEnumerable<Rating>> GetRatingsByClientIdAsync(int clientId);

        Task<Rating?> GetRatingByIdAsync(int id);

        Task<Rating> GetRatingByPropertyAndClientAsync(int propertyId, int clientId);

        Task UpdateRating(Rating rating);

        Task DeleteRatingAsync(int id);

        Task<double> GetAverageRatingAsync(int propertyId);

        Task<int> GetRatingCountAsync(int propertyId);  
    }
}
