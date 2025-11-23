using Microsoft.AspNetCore.Mvc;
using R.Domain.Infra.Interfaces;
using System.Linq;
using System.Threading.Tasks;

namespace R.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class OwnerController : ControllerBase
    {
        private readonly IOwnerRepository _ownerRepository;

        public OwnerController(IOwnerRepository ownerRepository)
        {
            _ownerRepository = ownerRepository;
        }

        [HttpGet]
        public async Task<IActionResult> GetAllOwners()
        {
            var owners = await _ownerRepository.GetAllOwnersAsync();
            var ownerDtos = owners.Select(o => new 
            {
                o.OwnerId,
                o.Company,
                Name = o.User != null ? o.User.Name : "Unknown"
            });
            return Ok(ownerDtos);
        }
    }
}
