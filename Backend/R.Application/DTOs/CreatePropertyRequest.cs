using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.Text;

using System.ComponentModel.DataAnnotations;

namespace R.Application.DTOs
{
    public class CreatePropertyRequest
    {
        [MinLength(5, ErrorMessage = "Titulli duhet të ketë të paktën 5 karaktere.")]
        public string Title { get; set; }
        public string Description { get; set; }
        public string Address { get; set; }
        public decimal Price { get; set; }
        public IFormFile? Image { get; set; }
    }
}
