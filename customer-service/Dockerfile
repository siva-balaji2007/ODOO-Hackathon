FROM eclipse-temurin:8-jre-alpine
ADD target/customer-service.jar customer-service.jar
EXPOSE 8542
ENTRYPOINT ["java", "-jar", "/customer-service.jar"]
