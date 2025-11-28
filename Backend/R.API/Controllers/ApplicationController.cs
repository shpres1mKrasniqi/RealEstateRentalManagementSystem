using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using R.Application.DTOs;
using R.Application.Services;
using R.Domain.Infra.Interfaces;
using System.Security.Claims;
using System.Threading.Tasks;

namespace R.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ApplicationController : ControllerBase
    {
        private readonly IApplicationService _applicationService;
        private readonly IClientRepository _clientRepository;
        private readonly IOwnerRepository _ownerRepository;

        public ApplicationController(IApplicationService applicationService, IClientRepository clientRepository, IOwnerRepository ownerRepository)
        {
            _applicationService = applicationService;
            _clientRepository = clientRepository;
            _ownerRepository = ownerRepository;
        }

        [HttpPost]
        [Authorize(Roles = "Client")]
        public async Task<IActionResult> CreateApplication([FromBody] CreateApplicationDto dto)
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");
            var client = await _clientRepository.GetByUserIdAsync(userId);

            if (client == null)
            {
                return BadRequest("User is not registered as a client.");
            }

            try
            {
                var result = await _applicationService.CreateApplicationAsync(client.ClientId, dto);
                return Ok(result);
            }
            catch (System.Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpGet("my-applications")]
        [Authorize(Roles = "Client")]
        public async Task<IActionResult> GetMyApplications()
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");
            var client = await _clientRepository.GetByUserIdAsync(userId);

            if (client == null)
            {
                return BadRequest("User is not registered as a client.");
            }

            var applications = await _applicationService.GetClientApplicationsAsync(client.ClientId);
            return Ok(applications);
        }

        [HttpGet("owner")]
        [Authorize(Roles = "Owner")]
        public async Task<IActionResult> GetOwnerApplications()
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");
            var owner = await _ownerRepository.GetByUserIdAsync(userId);

            if (owner == null)
            {
                return BadRequest("User is not registered as an owner.");
            }

            var applications = await _applicationService.GetOwnerApplicationsAsync(owner.OwnerId);
            return Ok(applications);
        }

        [HttpPut("{id}/status")]
        [Authorize(Roles = "Owner")]
        public async Task<IActionResult> UpdateApplicationStatus(int id, [FromBody] UpdateApplicationStatusDto dto)
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");
            var owner = await _ownerRepository.GetByUserIdAsync(userId);

            if (owner == null)
            {
                return BadRequest("User is not registered as an owner.");
            }

            try
            {
                await _applicationService.UpdateApplicationStatusAsync(owner.OwnerId, id, dto);
                return NoContent();
            }
            catch (System.Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
    }
}
