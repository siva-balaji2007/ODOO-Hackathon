FROM eclipse-temurin:8-jre-alpine
ADD target/payroll-service.jar payroll-service.jar
EXPOSE 8084
ENTRYPOINT ["java", "-jar", "/payroll-service.jar"]
