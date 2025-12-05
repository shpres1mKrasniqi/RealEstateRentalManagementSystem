using R.Application.DTOs;
using R.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Text;

namespace R.Application.Services
{
    public interface IRatingService
    {

        Task<RatingDto> CreateRatingAsync(int clientId, CreatePropertyReviewDto createRatingDto);

        Task<IEnumerable<RatingDto>> GetRatingsByPropertyIdAsync(int propertyId);

        Task<IEnumerable<RatingDto>> GetRatingsByClientIdAsync(int clientId);

        Task<RatingDto> GetRatingByIdAsync(int id);

        Task<RatingDto> GetRatingByPropertyAndClientAsync(int propertyId, int clientId);

        Task UpdateRatingAsync(int id, UpdatePropertyReviewDto updateRatingDto);
        Task DeleteRatingAsync(int id);
        Task<PropertyRatingSummaryDto> GetRatingSummaryAsync(int propertyId);

        Task<bool> HasClientRatedPropertyAsync(int propertyId, int clientId);
    }
}
