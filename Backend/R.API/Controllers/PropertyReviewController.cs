using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using R.Application.DTOs;
using R.Application.Services;
using R.Domain.Infra.Interfaces;
using System.Security.Claims;

namespace R.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PropertyReviewController : ControllerBase
    {
        private readonly IRatingService _ratingService;

        private readonly IClientRepository _clientRepository;

        public PropertyReviewController(IRatingService ratingService, IClientRepository clientRepository)
        {
            _ratingService = ratingService;
            _clientRepository = clientRepository;
        }

        [HttpPost]
        [Authorize(Roles = "Client")]
        public async Task<IActionResult> CreateReview([FromBody] CreatePropertyReviewDto createReviewDto)
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");
            var client = await _clientRepository.GetByUserIdAsync(userId);

            if (client == null)
                return BadRequest("User is not registered as a client.");

            try
            {
            
                var review = await _ratingService.CreateRatingAsync(client.ClientId, createReviewDto);
                return Ok(review);
            }
            catch (InvalidOperationException ex)
            {
                return BadRequest(ex.Message);
            }
            catch (KeyNotFoundException ex)
            {
                return NotFound(ex.Message);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Client")]
        public async Task<IActionResult> DeleteReview(int id)
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");
            var client = await _clientRepository.GetByUserIdAsync(userId);

            if (client == null)
                return BadRequest("User is not registered as a client.");

            var existingReview = await _ratingService.GetRatingByIdAsync(id);
            if (existingReview == null)
                return NotFound("Review not found.");

            if (existingReview.ClientId != client.ClientId)
                return Unauthorized("You can only delete your own reviews.");

            await _ratingService.DeleteRatingAsync(id);
            return NoContent();
        }


        [HttpGet("property/{propertyId}")]
        public async Task<IActionResult> GetPropertyTatings(int propertyId)
        {
            var ratings = await _ratingService.GetRatingsByPropertyIdAsync(propertyId);
            return Ok(ratings);
        }


        [HttpGet("my-ratings")]
        public async Task<IActionResult> GetMyRatings()
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");
            var client = await _clientRepository.GetByUserIdAsync(userId);

            if (client == null)
                return BadRequest("User is not registered as a client.");

            var reviews = await _ratingService.GetRatingsByClientIdAsync(client.ClientId);
            return Ok(reviews);
        }

        [HttpGet("property/{propertyId}/summaary")]
        public async Task<IActionResult> GetPropertyRatingSummary(int propertyId)
        {
            var summary = await _ratingService.GetRatingSummaryAsync(propertyId);
            return Ok(summary);
        }

        [HttpGet("property/{propertyId}/check")]
        [Authorize(Roles = "Client")]
        public async Task<IActionResult> CheckIfReviewed(int propertyId)
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");
            var client = await _clientRepository.GetByUserIdAsync(userId);

            if (client == null)
                return BadRequest("User is not registered as a client.");

            var hasReviewed = await _ratingService.HasClientRatedPropertyAsync(propertyId, client.ClientId);
            return Ok(new { HasReviewed = hasReviewed, ClientId = client.ClientId });
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "Client")]
        public async Task<IActionResult> UpdateReview(int id, [FromBody] UpdatePropertyReviewDto updateReviewDto)
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");
            var client = await _clientRepository.GetByUserIdAsync(userId);

            if (client == null)
                return BadRequest("User is not registered as a client.");

            var existingReview = await _ratingService.GetRatingByIdAsync(id);
            if (existingReview == null)
                return NotFound("Review not found.");

            if (existingReview.ClientId != client.ClientId)
                return Unauthorized("You can only update your own reviews.");

            try
            {
                await _ratingService.UpdateRatingAsync(id, updateReviewDto);
                return Ok(await _ratingService.GetRatingByIdAsync(id));
            }
            catch (KeyNotFoundException ex)
            {
                return NotFound(ex.Message);
            }
        }
    }
}
