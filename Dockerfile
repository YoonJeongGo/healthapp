# 1) build stage (mvnw 안 씀)
FROM maven:3.9.9-eclipse-temurin-17 AS build
WORKDIR /app

# 캐시 최적화: pom 먼저 복사 후 의존성 다운로드
COPY pom.xml ./
RUN mvn -B -DskipTests dependency:go-offline

# 소스 복사 후 빌드
COPY src ./src
RUN mvn -B -DskipTests package

# 2) run stage
FROM eclipse-temurin:17-jre
WORKDIR /app
COPY --from=build /app/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
