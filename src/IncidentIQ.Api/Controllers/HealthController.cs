using Microsoft.AspNetCore.Mvc;

namespace IncidentIQ.Api.Controllers;

[ApiController]
[Route("api/v1/health")]
public sealed class HealthController : ControllerBase
{
    private readonly IHostEnvironment _environment;

    public HealthController(IHostEnvironment environment)
    {
        _environment = environment;
    }

    [HttpGet]
    [ProducesResponseType<HealthResponse>(StatusCodes.Status200OK)]
    public ActionResult<HealthResponse> Get()
    {
        var response = new HealthResponse(
            Service: "IncidentIQ.Api",
            Status: "Healthy",
            UtcTime: DateTimeOffset.UtcNow,
            Environment: _environment.EnvironmentName
        );

        return Ok(response);
    }
}

public sealed record HealthResponse(
    string Service,
    string Status,
    DateTimeOffset UtcTime,
    string Environment
);