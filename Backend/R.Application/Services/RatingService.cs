using Microsoft.Identity.Client;
using R.Application.DTOs;
using R.Domain.Entities;
using R.Domain.Infra.Interfaces;
using System;
using System.Collections.Generic;
using System.Text;

namespace R.Application.Services
{
    public class RatingService : IRatingService
    {
        private readonly IPropertyReviewRepository _reviewRepository;
        private readonly IClientRepository _clientRepository;
        private readonly IPropertyRepository _propertyRepository;

        public RatingService(IPropertyReviewRepository reviewRepository, IClientRepository clientRepository, IPropertyRepository propertyRepository)
        {
            _reviewRepository = reviewRepository;
            _clientRepository = clientRepository;
            _propertyRepository = propertyRepository;
        }

        public async Task<RatingDto> CreateRatingAsync(int clientId, CreatePropertyReviewDto createDto)
        {
            // 1. Kontrollo pronën
            var property = await _propertyRepository.GetPropertyByIdAsync(createDto.PropertyId);
            if (property == null)
                throw new Exception("Property not found");

            // 2. Kontrollo nëse ekziston review nga ky klient
            var existingReview = await _reviewRepository.GetRatingByPropertyAndClientAsync(createDto.PropertyId, clientId);
            if (existingReview != null)
                throw new Exception("Client has already reviewed this property");

            // 3. Krijo entitetin
            var rating = new Rating
            {
                PropertyId = createDto.PropertyId,
                ClientId = clientId,
                Score = createDto.Rating,
                Comment = createDto.Comment,
                CreatedAt = DateTime.UtcNow
            };

            var createdRating = await _reviewRepository.CreateRatingAsync(rating);

            var fullRating = await _reviewRepository.GetRatingByIdAsync(createdRating.Id);
            return MapToDto(fullRating);
        }


        public async Task<IEnumerable<RatingDto>> GetRatingsByPropertyIdAsync(int propertyId)
        {
            var reviews=await  _reviewRepository.GetRatingsByPropertyIdAsync(propertyId);
            return reviews.Select(MapToDto);
        }

        public async Task<IEnumerable<RatingDto>> GetRatingsByClientIdAsync(int clientId)
        {
           var reviews = await _reviewRepository.GetRatingsByClientIdAsync(clientId);
            return reviews.Select(MapToDto);
        }

        public async Task<RatingDto> GetRatingByIdAsync(int id)
        {
            var review=await  _reviewRepository.GetRatingByIdAsync(id);
            return review == null ? null : MapToDto(review);
        }

        public async Task<RatingDto> GetRatingByPropertyAndClientAsync(int propertyId, int clientId)
        {
            var rating = await _reviewRepository.GetRatingByPropertyAndClientAsync(propertyId, clientId);
            return rating == null ? null : MapToDto(rating);
        }

        public async Task UpdateRatingAsync(int id, UpdatePropertyReviewDto dto)
        {
            var existingRating = await _reviewRepository.GetRatingByIdAsync(id);
            if (existingRating == null)
            {
                throw new Exception("Rating not found");
            }

            existingRating.Score = dto.Rating;
            existingRating.Comment = dto.Comment;
            await _reviewRepository.UpdateRating(existingRating);

        }

        public async Task DeleteRatingAsync(int id)
        {
            await _reviewRepository.DeleteRatingAsync(id);
        }

        public async Task<PropertyRatingSummaryDto> GetRatingSummaryAsync(int propertyId)
        {
            var reviews = await _reviewRepository.GetRatingsByPropertyIdAsync(propertyId);
            var averageRating = await _reviewRepository.GetAverageRatingAsync(propertyId);
            var totalReviews = await _reviewRepository.GetRatingCountAsync(propertyId);
            return new PropertyRatingSummaryDto
            {
                AverageRating = averageRating,
                TotalReviews = totalReviews,
                Rating1 = reviews.Count(r => r.Score == 1),
                Rating2 = reviews.Count(r => r.Score == 2),
                Rating3 = reviews.Count(r => r.Score == 3),
                Rating4 = reviews.Count(r => r.Score == 4),
                Rating5 = reviews.Count(r => r.Score == 5)
            };
        }

        public async Task<bool> HasClientRatedPropertyAsync(int propertyId, int clientId)
        {
            var rating = await _reviewRepository.GetRatingByPropertyAndClientAsync(propertyId, clientId);
            return rating != null;
        }

        private RatingDto MapToDto(Rating review)
        {
            return new RatingDto
            {
                Id = review.Id,
                PropertyId = review.PropertyId,
                ClientId = review.ClientId,
                Score = review.Score,
                Comment = review.Comment,
                CreatedAt = review.CreatedAt,
                Client = review.Client != null ? new ClientDto
                {
                    ClientId = review.Client.ClientId,
                    Name = review.Client.User.Name
                } : null,
                Property = review.Property != null ? new PropertyDto
                {
                    Id = review.Property.Id,
                    Title = review.Property.Title
                } : null
            };
        }


    }
}
