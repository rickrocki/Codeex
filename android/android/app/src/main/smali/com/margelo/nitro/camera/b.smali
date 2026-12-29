.class public final Lcom/margelo/nitro/camera/b;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# virtual methods
.method public final create(Lcom/margelo/nitro/camera/BinnedConstraint;)Lcom/margelo/nitro/camera/Constraint;
    .locals 0

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    new-instance p0, Lcom/margelo/nitro/camera/Constraint$Eigth;

    invoke-direct {p0, p1}, Lcom/margelo/nitro/camera/Constraint$Eigth;-><init>(Lcom/margelo/nitro/camera/BinnedConstraint;)V

    return-object p0
.end method

.method public final create(Lcom/margelo/nitro/camera/FPSConstraint;)Lcom/margelo/nitro/camera/Constraint;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Lcom/margelo/nitro/camera/Constraint$First;

    .line 5
    .line 6
    invoke-direct {p0, p1}, Lcom/margelo/nitro/camera/Constraint$First;-><init>(Lcom/margelo/nitro/camera/FPSConstraint;)V

    .line 7
    .line 8
    .line 9
    return-object p0
.end method

.method public final create(Lcom/margelo/nitro/camera/PhotoHDRConstraint;)Lcom/margelo/nitro/camera/Constraint;
    .locals 0

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    new-instance p0, Lcom/margelo/nitro/camera/Constraint$Sixth;

    invoke-direct {p0, p1}, Lcom/margelo/nitro/camera/Constraint$Sixth;-><init>(Lcom/margelo/nitro/camera/PhotoHDRConstraint;)V

    return-object p0
.end method

.method public final create(Lcom/margelo/nitro/camera/PixelFormatConstraint;)Lcom/margelo/nitro/camera/Constraint;
    .locals 0

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 15
    new-instance p0, Lcom/margelo/nitro/camera/Constraint$Seventh;

    invoke-direct {p0, p1}, Lcom/margelo/nitro/camera/Constraint$Seventh;-><init>(Lcom/margelo/nitro/camera/PixelFormatConstraint;)V

    return-object p0
.end method

.method public final create(Lcom/margelo/nitro/camera/PreviewStabilizationModeConstraint;)Lcom/margelo/nitro/camera/Constraint;
    .locals 0

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    new-instance p0, Lcom/margelo/nitro/camera/Constraint$Third;

    invoke-direct {p0, p1}, Lcom/margelo/nitro/camera/Constraint$Third;-><init>(Lcom/margelo/nitro/camera/PreviewStabilizationModeConstraint;)V

    return-object p0
.end method

.method public final create(Lcom/margelo/nitro/camera/ResolutionBiasConstraint;)Lcom/margelo/nitro/camera/Constraint;
    .locals 0

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    new-instance p0, Lcom/margelo/nitro/camera/Constraint$Fourth;

    invoke-direct {p0, p1}, Lcom/margelo/nitro/camera/Constraint$Fourth;-><init>(Lcom/margelo/nitro/camera/ResolutionBiasConstraint;)V

    return-object p0
.end method

.method public final create(Lcom/margelo/nitro/camera/VideoDynamicRangeConstraint;)Lcom/margelo/nitro/camera/Constraint;
    .locals 0

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 13
    new-instance p0, Lcom/margelo/nitro/camera/Constraint$Fifth;

    invoke-direct {p0, p1}, Lcom/margelo/nitro/camera/Constraint$Fifth;-><init>(Lcom/margelo/nitro/camera/VideoDynamicRangeConstraint;)V

    return-object p0
.end method

.method public final create(Lcom/margelo/nitro/camera/VideoStabilizationModeConstraint;)Lcom/margelo/nitro/camera/Constraint;
    .locals 0

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    new-instance p0, Lcom/margelo/nitro/camera/Constraint$Second;

    invoke-direct {p0, p1}, Lcom/margelo/nitro/camera/Constraint$Second;-><init>(Lcom/margelo/nitro/camera/VideoStabilizationModeConstraint;)V

    return-object p0
.end method
