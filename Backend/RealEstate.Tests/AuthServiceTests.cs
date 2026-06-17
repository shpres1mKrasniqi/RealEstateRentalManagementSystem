
using Moq;
using R.Application.DTOs;
using R.Application.Services;
using R.Domain.Entities;
using R.Domain.Infra.Interfaces;

[TestFixture]
public class AuthServiceTests
{
    private Mock<IUserRepository> _userRepoMock;
    private Mock<IRoleRepositry> _roleRepoMock;
    private Mock<IRefreshTokenRepositry> _refreshRepoMock;
    private Mock<ITokenService> _tokenServiceMock;
    private Mock<IOwnerRepository> _ownerRepoMock;
    private Mock<IClientRepository> _clientRepoMock;
    private AuthService _authService = null!;
    private Mock<IUnitOfWork> _unitOfWorkMock;


    [SetUp]
    public void Setup()
    {
        _userRepoMock = new Mock<IUserRepository>();
        _roleRepoMock = new Mock<IRoleRepositry>();
        _refreshRepoMock = new Mock<IRefreshTokenRepositry>();
        _tokenServiceMock = new Mock<ITokenService>();
        _ownerRepoMock = new Mock<IOwnerRepository>();
        _clientRepoMock = new Mock<IClientRepository>();
        _unitOfWorkMock = new Mock<IUnitOfWork>();
        _authService = new AuthService(
            _userRepoMock.Object,
            _roleRepoMock.Object,
            _refreshRepoMock.Object,
            _tokenServiceMock.Object,
            _ownerRepoMock.Object,
            _clientRepoMock.Object,
            _unitOfWorkMock.Object
        );
    }

    [Test]
    public async Task Register_Should_Throw_Exception_When_Email_Already_Exists()
    {
        var request = new RegisterClientDto
        {
            Name = "Test User",
            Email = "florent@test.com",
            Password = "password123",
            Profession = "Engineer"
        };

        _roleRepoMock.Setup(repo => repo.ExistsAsync(It.IsAny<int>()))
            .ReturnsAsync(true);

        _userRepoMock.Setup(repo => repo.EmailExistsAsync(request.Email))
            .ReturnsAsync(true);


        var ex = Assert.ThrowsAsync<Exception>(async () =>
        {
            await _authService.RegisterClientAsync(request);
        });


        Assert.That(ex.Message, Is.EqualTo("Email already exists!"));
    }


    [Test]
    public async Task Register_Should_Throw_Exception_When_Role_Does_Not_Exist()
    {
        var request = new RegisterClientDto
        {
            Name = "Test User",
            Email = "shpresimTest123@test.com",
            Password = "password123",
            Profession = "Engineer"
        };

        _roleRepoMock.Setup(repo => repo.ExistsAsync(3))
      .ReturnsAsync(false);

        _userRepoMock.Setup(repo => repo.EmailExistsAsync(request.Email))
            .ReturnsAsync(false);


        var ex = Assert.ThrowsAsync<Exception>(async () =>
        {
            await _authService.RegisterClientAsync(request);
        });

        Assert.That(ex.Message, Is.EqualTo("Invalid Role!"));

    }

    [Test]
    public async Task Login_Should_Return_AccessToken_When_Credentials_Are_Valid()
    {
        var dto = new LoginDto
        {
            Email = "test@test.com",
            Password = "password123"
        };

        var user = new User
        {
            Id = 1,
            Email = dto.Email,
            Name = "Test",
            Password = BCrypt.Net.BCrypt.HashPassword(dto.Password),
            Role = new Role { Name = "Client" }
        };

        _userRepoMock.Setup(r => r.GetByEmailAsync(dto.Email))
            .ReturnsAsync(user);

        _tokenServiceMock.Setup(t => t.GenerateAccessToken(user))
            .Returns("fake-jwt-token");

        _tokenServiceMock.Setup(t => t.GenerateRefreshToken())
            .Returns(new RefreshToken { Token = "refresh-token" });

        _refreshRepoMock.Setup(r => r.AddAsync(It.IsAny<RefreshToken>()))
            .Returns(Task.CompletedTask);

        var result = await _authService.LoginAsync(dto);

        Assert.IsNotNull(result.accessToken);
        Assert.That(result.accessToken, Is.EqualTo("fake-jwt-token"));

        _tokenServiceMock.Verify(t => t.GenerateAccessToken(user), Times.Once);
    }
}