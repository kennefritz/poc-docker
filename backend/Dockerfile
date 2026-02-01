FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src

# Copier le fichier .csproj et restaurer les dépendances
COPY TodoApi.csproj ./
RUN dotnet restore TodoApi.csproj

# Copier tout le reste et compiler
COPY . .
RUN dotnet build TodoApi.csproj -c Release -o /app/build
RUN dotnet publish TodoApi.csproj -c Release -o /app/publish

# Image runtime
FROM mcr.microsoft.com/dotnet/aspnet:8.0
WORKDIR /app
COPY --from=build /app/publish .

EXPOSE 5000
ENV ASPNETCORE_URLS=http://+:5000

ENTRYPOINT ["dotnet", "TodoApi.dll"]
 