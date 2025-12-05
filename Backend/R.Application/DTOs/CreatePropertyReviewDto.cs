using System.ComponentModel.DataAnnotations;

namespace R.Application.DTOs
{
    public class CreatePropertyReviewDto
    {
        [Required]
        public int PropertyId { get; set; }

        [Required]
        [Range(1, 5)]
        public int Rating { get; set; }

        public string? Comment { get; set; }

     
    }
}
