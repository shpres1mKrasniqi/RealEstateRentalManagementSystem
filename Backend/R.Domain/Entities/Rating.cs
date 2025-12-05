using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text;

namespace R.Domain.Entities
{
    public class Rating
    {
        public int Id { get; set; }

        [Required]
        public int PropertyId { get; set; }
        [Required]
        public int ClientId { get; set; }
        [Required]
        [Range(1, 5)]
        public int Score{ get; set; }

        public string? Comment { get; set; }    
        public DateTime CreatedAt { get; set; }

        [ForeignKey("PropertyId")]
        public Property Property { get; set; }

        [ForeignKey("ClientId")]
        public Client Client { get; set; }


    }
}
