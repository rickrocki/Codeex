.class public abstract Lcom/margelo/nitro/camera/Constraint;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/margelo/nitro/camera/Constraint$Eigth;,
        Lcom/margelo/nitro/camera/Constraint$Fifth;,
        Lcom/margelo/nitro/camera/Constraint$First;,
        Lcom/margelo/nitro/camera/Constraint$Fourth;,
        Lcom/margelo/nitro/camera/Constraint$Second;,
        Lcom/margelo/nitro/camera/Constraint$Seventh;,
        Lcom/margelo/nitro/camera/Constraint$Sixth;,
        Lcom/margelo/nitro/camera/Constraint$Third;
    }
.end annotation


# static fields
.field public static final a:Lcom/margelo/nitro/camera/b;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/margelo/nitro/camera/b;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/camera/Constraint;->a:Lcom/margelo/nitro/camera/b;

    .line 7
    .line 8
    return-void
.end method

.method public static final create(Lcom/margelo/nitro/camera/BinnedConstraint;)Lcom/margelo/nitro/camera/Constraint;
    .locals 1

    .line 1
    sget-object v0, Lcom/margelo/nitro/camera/Constraint;->a:Lcom/margelo/nitro/camera/b;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Lcom/margelo/nitro/camera/b;->create(Lcom/margelo/nitro/camera/BinnedConstraint;)Lcom/margelo/nitro/camera/Constraint;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public static final create(Lcom/margelo/nitro/camera/FPSConstraint;)Lcom/margelo/nitro/camera/Constraint;
    .locals 1

    .line 8
    sget-object v0, Lcom/margelo/nitro/camera/Constraint;->a:Lcom/margelo/nitro/camera/b;

    invoke-virtual {v0, p0}, Lcom/margelo/nitro/camera/b;->create(Lcom/margelo/nitro/camera/FPSConstraint;)Lcom/margelo/nitro/camera/Constraint;

    move-result-object p0

    return-object p0
.end method

.method public static final create(Lcom/margelo/nitro/camera/PhotoHDRConstraint;)Lcom/margelo/nitro/camera/Constraint;
    .locals 1

    .line 9
    sget-object v0, Lcom/margelo/nitro/camera/Constraint;->a:Lcom/margelo/nitro/camera/b;

    invoke-virtual {v0, p0}, Lcom/margelo/nitro/camera/b;->create(Lcom/margelo/nitro/camera/PhotoHDRConstraint;)Lcom/margelo/nitro/camera/Constraint;

    move-result-object p0

    return-object p0
.end method

.method public static final create(Lcom/margelo/nitro/camera/PixelFormatConstraint;)Lcom/margelo/nitro/camera/Constraint;
    .locals 1

    .line 10
    sget-object v0, Lcom/margelo/nitro/camera/Constraint;->a:Lcom/margelo/nitro/camera/b;

    invoke-virtual {v0, p0}, Lcom/margelo/nitro/camera/b;->create(Lcom/margelo/nitro/camera/PixelFormatConstraint;)Lcom/margelo/nitro/camera/Constraint;

    move-result-object p0

    return-object p0
.end method

.method public static final create(Lcom/margelo/nitro/camera/PreviewStabilizationModeConstraint;)Lcom/margelo/nitro/camera/Constraint;
    .locals 1

    .line 11
    sget-object v0, Lcom/margelo/nitro/camera/Constraint;->a:Lcom/margelo/nitro/camera/b;

    invoke-virtual {v0, p0}, Lcom/margelo/nitro/camera/b;->create(Lcom/margelo/nitro/camera/PreviewStabilizationModeConstraint;)Lcom/margelo/nitro/camera/Constraint;

    move-result-object p0

    return-object p0
.end method

.method public static final create(Lcom/margelo/nitro/camera/ResolutionBiasConstraint;)Lcom/margelo/nitro/camera/Constraint;
    .locals 1

    .line 12
    sget-object v0, Lcom/margelo/nitro/camera/Constraint;->a:Lcom/margelo/nitro/camera/b;

    invoke-virtual {v0, p0}, Lcom/margelo/nitro/camera/b;->create(Lcom/margelo/nitro/camera/ResolutionBiasConstraint;)Lcom/margelo/nitro/camera/Constraint;

    move-result-object p0

    return-object p0
.end method

.method public static final create(Lcom/margelo/nitro/camera/VideoDynamicRangeConstraint;)Lcom/margelo/nitro/camera/Constraint;
    .locals 1

    .line 13
    sget-object v0, Lcom/margelo/nitro/camera/Constraint;->a:Lcom/margelo/nitro/camera/b;

    invoke-virtual {v0, p0}, Lcom/margelo/nitro/camera/b;->create(Lcom/margelo/nitro/camera/VideoDynamicRangeConstraint;)Lcom/margelo/nitro/camera/Constraint;

    move-result-object p0

    return-object p0
.end method

.method public static final create(Lcom/margelo/nitro/camera/VideoStabilizationModeConstraint;)Lcom/margelo/nitro/camera/Constraint;
    .locals 1

    .line 14
    sget-object v0, Lcom/margelo/nitro/camera/Constraint;->a:Lcom/margelo/nitro/camera/b;

    invoke-virtual {v0, p0}, Lcom/margelo/nitro/camera/b;->create(Lcom/margelo/nitro/camera/VideoStabilizationModeConstraint;)Lcom/margelo/nitro/camera/Constraint;

    move-result-object p0

    return-object p0
.end method
