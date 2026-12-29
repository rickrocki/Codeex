.class public final Lcom/margelo/nitro/camera/PhotoFile$Companion;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/margelo/nitro/camera/PhotoFile;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Companion"
.end annotation


# direct methods
.method public static final synthetic a(Lcom/margelo/nitro/camera/PhotoFile$Companion;Ljava/lang/String;DDLcom/margelo/nitro/camera/CameraOrientation;ZDZLcom/margelo/nitro/camera/PhotoContainerFormat;)Lcom/margelo/nitro/camera/PhotoFile;
    .locals 0

    .line 1
    invoke-direct/range {p0 .. p11}, Lcom/margelo/nitro/camera/PhotoFile$Companion;->fromCpp(Ljava/lang/String;DDLcom/margelo/nitro/camera/CameraOrientation;ZDZLcom/margelo/nitro/camera/PhotoContainerFormat;)Lcom/margelo/nitro/camera/PhotoFile;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final fromCpp(Ljava/lang/String;DDLcom/margelo/nitro/camera/CameraOrientation;ZDZLcom/margelo/nitro/camera/PhotoContainerFormat;)Lcom/margelo/nitro/camera/PhotoFile;
    .locals 0

    .line 1
    new-instance p0, Lcom/margelo/nitro/camera/PhotoFile;

    .line 2
    .line 3
    invoke-direct/range {p0 .. p11}, Lcom/margelo/nitro/camera/PhotoFile;-><init>(Ljava/lang/String;DDLcom/margelo/nitro/camera/CameraOrientation;ZDZLcom/margelo/nitro/camera/PhotoContainerFormat;)V

    .line 4
    .line 5
    .line 6
    return-object p0
.end method
