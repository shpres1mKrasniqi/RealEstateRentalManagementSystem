using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using R.Application.DTOs;
using R.Application.Services;
using R.Domain.Infra.Interfaces;
using System;
using System.Security.Claims;
using System.Threading.Tasks;

namespace R.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PaymentController : ControllerBase
    {
        private readonly IPaymentService _paymentService;
        private readonly IClientRepository _clientRepository;
        private readonly IOwnerRepository _ownerRepository;

        public PaymentController(
            IPaymentService paymentService,
            IClientRepository clientRepository,
            IOwnerRepository ownerRepository)
        {
            _paymentService = paymentService;
            _clientRepository = clientRepository;
            _ownerRepository = ownerRepository;
        }

        [HttpPost]
        [Authorize(Roles = "Owner")]
        public async Task<IActionResult> CreatePaymentRequest([FromBody] CreatePaymentDto dto)
        {
            try
            {
                var userIdClaim = User.FindFirst(ClaimTypes.NameIdentifier);
                if (userIdClaim == null || !int.TryParse(userIdClaim.Value, out int userId))
                {
                    return Unauthorized("Invalid user token.");
                }

                var owner = await _ownerRepository.GetByUserIdAsync(userId);
                if (owner == null) return Unauthorized(new { message = "Owner account not found." });

                var payment = await _paymentService.CreatePaymentRequestAsync(dto, owner.OwnerId);
                return Ok(payment);
            }
            catch (Exception ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }

        [HttpPut("{id}/pay")]
        [Authorize(Roles = "Client")]
        public async Task<IActionResult> Pay(int id)
        {
            try
            {
                var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier).Value);
                var client = await _clientRepository.GetByUserIdAsync(userId);
                if (client == null) return Unauthorized("Client account not found.");

                var payment = await _paymentService.PayAsync(id, client.ClientId);
                return Ok(payment);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpGet("contract/{contractId}")]
        [Authorize]
        public async Task<IActionResult> GetPaymentsByContract(int contractId)
        {
            var payments = await _paymentService.GetPaymentsByContractAsync(contractId);
            return Ok(payments);
        }

        [HttpGet("pending/client")]
        [Authorize(Roles = "Client")]
        public async Task<IActionResult> GetPendingPaymentsForClient()
        {
            try
            {
                var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier).Value);
                var client = await _clientRepository.GetByUserIdAsync(userId);
                if (client == null) return Unauthorized("Client account not found.");

                var payments = await _paymentService.GetPendingPaymentsForClientAsync(client.ClientId);
                return Ok(payments);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
    }
}
