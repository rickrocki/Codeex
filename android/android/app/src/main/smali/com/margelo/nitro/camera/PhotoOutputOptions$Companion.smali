.class public final Lcom/margelo/nitro/camera/PhotoOutputOptions$Companion;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/margelo/nitro/camera/PhotoOutputOptions;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Companion"
.end annotation


# direct methods
.method public static final synthetic a(Lcom/margelo/nitro/camera/PhotoOutputOptions$Companion;Lcom/margelo/nitro/camera/Size;Lcom/margelo/nitro/camera/TargetPhotoContainerFormat;DLcom/margelo/nitro/camera/QualityPrioritization;Lcom/margelo/nitro/camera/Size;)Lcom/margelo/nitro/camera/PhotoOutputOptions;
    .locals 0

    .line 1
    invoke-direct/range {p0 .. p6}, Lcom/margelo/nitro/camera/PhotoOutputOptions$Companion;->fromCpp(Lcom/margelo/nitro/camera/Size;Lcom/margelo/nitro/camera/TargetPhotoContainerFormat;DLcom/margelo/nitro/camera/QualityPrioritization;Lcom/margelo/nitro/camera/Size;)Lcom/margelo/nitro/camera/PhotoOutputOptions;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final fromCpp(Lcom/margelo/nitro/camera/Size;Lcom/margelo/nitro/camera/TargetPhotoContainerFormat;DLcom/margelo/nitro/camera/QualityPrioritization;Lcom/margelo/nitro/camera/Size;)Lcom/margelo/nitro/camera/PhotoOutputOptions;
    .locals 0

    .line 1
    new-instance p0, Lcom/margelo/nitro/camera/PhotoOutputOptions;

    .line 2
    .line 3
    invoke-direct/range {p0 .. p6}, Lcom/margelo/nitro/camera/PhotoOutputOptions;-><init>(Lcom/margelo/nitro/camera/Size;Lcom/margelo/nitro/camera/TargetPhotoContainerFormat;DLcom/margelo/nitro/camera/QualityPrioritization;Lcom/margelo/nitro/camera/Size;)V

    .line 4
    .line 5
    .line 6
    return-object p0
.end method
