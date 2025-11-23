using Microsoft.AspNetCore.Http;

namespace R.API.Models
{
    public class CreatePropertyRequest
    {
        public string Title { get; set; }
        public string Description { get; set; }
        public string Address { get; set; }
        public decimal Price { get; set; }
        public IFormFile? Image { get; set; }
    }
}
