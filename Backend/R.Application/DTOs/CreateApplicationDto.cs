using System;

namespace R.Application.DTOs
{
    public class CreateApplicationDto
    {
        public int PropertyId { get; set; }
        // ClientId will be extracted from the token, so we might not need it here, 
        // but if the service expects it in DTO, we can add it. 
        // Usually better to pass it separately or set it in the service.
        // For now, I'll keep it simple.
    }
}
