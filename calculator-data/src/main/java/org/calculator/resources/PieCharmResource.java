package org.calculator.resources;

import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.inject.Inject;
import jakarta.ws.rs.DefaultValue;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.QueryParam;
import jakarta.ws.rs.core.Response;
import org.calculator.dto.BarChartDTO;
import org.calculator.dto.PieChartDTO;
import org.calculator.entities.PieCharElement;
import org.calculator.entities.ResultData;
import org.calculator.repositories.PieCharmRepository;
import org.calculator.repositories.ResultDataRepository;

import java.time.LocalDate;
import java.time.temporal.TemporalAdjusters;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Path("/data")
public class PieCharmResource {

    private final PieCharmRepository pieCharmRepository;
    private final ObjectMapper objectMapper;
    private final ResultDataRepository resultDataRepository;

    @Inject
    public PieCharmResource(
            PieCharmRepository pieCharmRepository,
            ObjectMapper objectMapper,
            ResultDataRepository resultDataRepository) {
        this.pieCharmRepository = pieCharmRepository;
        this.objectMapper = objectMapper;
        this.resultDataRepository = resultDataRepository;
    }

    @GET
    public Response getAll() {
        return Response.status(Response.Status.OK).entity(pieCharmRepository.findAll().list()).build();
    }

    @GET
    @Path("/chart")
    public Response getDataChart() {
        List<PieCharElement> pieCharElementList = pieCharmRepository.findAll().list();

        Map<String, Double> mapForDto = pieCharElementList.stream()
                .filter(el -> el.getType().equals("EXIT")).collect(Collectors.groupingBy(
                element -> element.getCategory(),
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

    @GET
    @Path("/result")
    public Response getResult() {
        ResultData resultData = resultDataRepository.findById(1L);

        return Response.status(Response.Status.OK).entity(resultData).build();
    }

    @GET
    @Path("/filter")
    public Response getDateByFilters(
            @QueryParam("startDate") LocalDate startDate,
            @QueryParam("andDate") LocalDate andDate
    ) {
        if (startDate == null)
            startDate = LocalDate.now();

        if(andDate == null)
            andDate = LocalDate.now().with(TemporalAdjusters.lastDayOfMonth());

        List<PieCharElement> pieCharElementList = pieCharmRepository.getDateByFilters(startDate, andDate);

        Map<String, Double> mapForDto = pieCharElementList.stream()
                .filter(el -> el.getType().equals("EXIT")).collect(Collectors.groupingBy(
                        element -> element.getCategory(),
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

    @GET
    @Path("/filter/barchart")
    public Response getDateBarByFilters(
            @QueryParam("startDate") LocalDate startDate,
            @QueryParam("andDate") LocalDate andDate
    ) {

        System.out.println(startDate);
        System.out.println(andDate);

        if (startDate == null)
            startDate = LocalDate.now();

        if(andDate == null)
            andDate = LocalDate.now().with(TemporalAdjusters.lastDayOfMonth());

        List<PieCharElement> pieCharElementList = pieCharmRepository.getDateByFilters(startDate, andDate);

        System.out.println(pieCharElementList);

        Map<String, Double> mapForDto = pieCharElementList.stream()
                .collect(Collectors.groupingBy(
                        element -> element.getCategory(),
                        Collectors.summingDouble(ele -> ele.getAmount())
                ));


        List<BarChartDTO> barChartDTOS = mapForDto
                .entrySet()
                .stream()
                .map(elem -> {
                    BarChartDTO barChartDTO = new BarChartDTO(
                            elem.getKey(),
                            elem.getValue()
                    );

                    return barChartDTO;
                })
                .toList();

        return Response.status(Response.Status.OK).entity(barChartDTOS).build();
    }
 }
