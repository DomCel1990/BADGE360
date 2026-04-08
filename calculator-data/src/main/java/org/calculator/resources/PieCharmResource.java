package org.calculator.resources;

import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.inject.Inject;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.core.Response;
import org.calculator.dto.PieChartDTO;
import org.calculator.entities.PieCharElement;
import org.calculator.repositories.PieCharmRepository;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Path("/data")
public class PieCharmResource {

    private final PieCharmRepository pieCharmRepository;
    private final ObjectMapper objectMapper;

    @Inject
    public PieCharmResource(PieCharmRepository pieCharmRepository, ObjectMapper objectMapper) {
        this.pieCharmRepository = pieCharmRepository;
        this.objectMapper = objectMapper;
    }

    @GET
    public Response getAll() {
        return Response.status(Response.Status.OK).entity(pieCharmRepository.findAll().list()).build();
    }

    @GET
    @Path("/chart")
    public Response getDataChart() {
        List<PieCharElement> pieCharElementList = pieCharmRepository.findAll().list();

        Map<String, Double> mapForDto = pieCharElementList.stream().collect(Collectors.groupingBy(
                element -> element.getType(),
                Collectors.summingDouble(ele -> ele.getAmount())
        ));


        List<PieChartDTO> pieChartDTOS = mapForDto
                .entrySet()
                .stream()
                .map(elem -> {
                    PieChartDTO pieChartDTO = new PieChartDTO(
                            elem.getKey(),
                            elem.getKey(),
                            elem.getValue()
                    );

                    return pieChartDTO;
                })
                .toList();

        return Response.status(Response.Status.OK).entity(pieChartDTOS).build();
    }
 }
