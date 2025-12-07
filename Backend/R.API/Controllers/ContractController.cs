using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using R.Application.DTOs;
using R.Application.Services;
using R.Domain.Entities;
using R.Domain.Enums;
using R.Domain.Infra.Interfaces;
using R.Infrastructure.Repositories;
using System.Reflection.Metadata.Ecma335;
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
        private readonly IApplicationRepository _applicationRepository;



        public ContractController(
            IContractService contractService,
            IOwnerRepository ownerRepository,
            IClientRepository clientRepository,
            IApplicationRepository applicationRepository)
        {
            _contractService = contractService;
            _ownerRepository = ownerRepository;
            _clientRepository = clientRepository;
            _applicationRepository = applicationRepository;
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
        [HttpGet("owner/accepted-applications")]
        [Authorize(Roles = "Owner")]
        public async Task<IActionResult> GetAcceptedApplicationsForOwner()
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");

            var owner = await _ownerRepository.GetByUserIdAsync(userId);
            if (owner == null)
                return Unauthorized("Vetëm pronarët mund t'i shohin aplikimet e pranuara");

            var apps = await _applicationRepository.GetAcceptedByOwnerId(owner.OwnerId);


            var dtoList = apps.Select(a => new
            {
                id = a.Id,
                applicationDate = a.ApplicationDate,
                status = a.Status.ToString(),
                property = new
                {
                    id = a.Property.Id,
                    title = a.Property.Title,
                    address = a.Property.Address,
                    price = a.Property.Price
                },
                client = new
                {
                    id = a.Client.ClientId,
                    user = new
                    {
                        name = a.Client.User.Name,
                        email = a.Client.User.Email
                    }
                }
            }).ToList();


            return Ok(dtoList);
        }


        [HttpGet("{id}")]
        [Authorize]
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
        [Authorize]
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
        [Authorize]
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

        [HttpPut("{id}/sign")]
[Authorize(Roles = "Client")]
public async Task<IActionResult> SignContract(int id)
{
    var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");
    var client = await _clientRepository.GetByUserIdAsync(userId);

    if (client == null)
        return Unauthorized("Duhet të jesh klient për të nënshkruar kontratën");

    var contract = await _contractService.GetContractByIdAsync(id);

    if (contract.ClientId != client.ClientId)
        return Unauthorized("Nuk mund të nënshkruani kontrata të tjera");

    await _contractService.SignContractAsync(id, client.ClientId);

    return Ok("Kontrata u nënshkrua me sukses");
}

    }
}
