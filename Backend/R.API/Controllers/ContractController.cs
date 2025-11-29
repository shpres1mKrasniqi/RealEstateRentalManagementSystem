using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using R.Application.DTOs;
using R.Application.Services;
using R.Domain.Entities;
using R.Domain.Enums;
using R.Domain.Infra.Interfaces;
using System.Security.Claims;

namespace R.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ContractController : ControllerBase
    {
        private readonly IContractService _contractService;
        private readonly IOwnerRepository _ownerRepository;
        private readonly IClientRepository _clientRepository;



        public ContractController(
            IContractService contractService,
            IOwnerRepository ownerRepository,
            IClientRepository clientRepository)
        {
            _contractService = contractService;
            _ownerRepository = ownerRepository;
            _clientRepository = clientRepository;
        }

        [HttpPost("CreateContract")]
        [Authorize(Roles = "Owner")]
        public async Task<IActionResult> CreateContract([FromBody] CreateContractDto dto)
        {

            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");


            var owner = await _ownerRepository.GetByUserIdAsync(userId);

            if(owner == null)
            {
                   return Unauthorized("Vetem pronaret mund te krijojne kontrata.");
            }

            try
            {
                var contract = await _contractService.CreateContractAsync(owner.OwnerId, dto);
                return Ok(contract);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }


        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetContract(int id)
        {
            try
            {
                var contract = await _contractService.GetContractByIdAsync(id);

                var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");

                var owner = await _ownerRepository.GetByUserIdAsync(userId);

                var client = await _clientRepository.GetByUserIdAsync(userId);

                if ((owner != null && contract.OwnerId == owner.OwnerId) ||
                    (client != null && contract.ClientId == client.ClientId))
                {
                    return Ok(contract);
                }

                return Unauthorized("Nuk keni akses per te pare kete kontrate.");


            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpGet("my-contracts")]
        public async Task<IActionResult> GetMyContracts()
        {

            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");
            var owner = await _ownerRepository.GetByUserIdAsync(userId);
          
            var client = await _clientRepository.GetByUserIdAsync(userId);

            if (owner !=null)
            {
                var contracts = await _contractService.GetOwnerContractsAsync(owner.OwnerId);
                return Ok(contracts);
            }

            else if(client != null)
            {
                var contracts = await _contractService.GetClientContractsAsync(client.ClientId);
                return Ok(contracts);
            }
            else
            {
                return Unauthorized("Nuk u gjet asnje rol per perdoruesin.");
          }



        }

        [HttpPut("{id}/status")]

        public async Task<IActionResult> UpdateContractStatus(int id, [FromBody] ContractStatus status)
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");    

            var owner = await _ownerRepository.GetByUserIdAsync(userId);

            if (owner ==null)
            {
                return BadRequest("Owneri nuk u gjet");
            }



            try
            {
               await _contractService.UpdateContractAsync(id, status);
                return NoContent();
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
    }
}
