.class public final Lf81;
.super Lcom/margelo/nitro/camera/HybridMeteringPointSpec;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final W:D

.field public final X:D

.field public final Y:Ljava/lang/Double;

.field public final Z:Lns1;


# direct methods
.method public constructor <init>(DDLjava/lang/Double;Lns1;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/margelo/nitro/camera/HybridMeteringPointSpec;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-wide p1, p0, Lf81;->W:D

    .line 5
    .line 6
    iput-wide p3, p0, Lf81;->X:D

    .line 7
    .line 8
    iput-object p5, p0, Lf81;->Y:Ljava/lang/Double;

    .line 9
    .line 10
    iput-object p6, p0, Lf81;->Z:Lns1;

    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public final getNormalizedSize()D
    .locals 2

    .line 1
    iget-object p0, p0, Lf81;->Z:Lns1;

    .line 2
    .line 3
    iget p0, p0, Lns1;->c:F

    .line 4
    .line 5
    float-to-double v0, p0

    .line 6
    return-wide v0
.end method

.method public final getNormalizedX()D
    .locals 2

    .line 1
    iget-object p0, p0, Lf81;->Z:Lns1;

    .line 2
    .line 3
    iget p0, p0, Lns1;->a:F

    .line 4
    .line 5
    float-to-double v0, p0

    .line 6
    return-wide v0
.end method

.method public final getNormalizedY()D
    .locals 2

    .line 1
    iget-object p0, p0, Lf81;->Z:Lns1;

    .line 2
    .line 3
    iget p0, p0, Lns1;->b:F

    .line 4
    .line 5
    float-to-double v0, p0

    .line 6
    return-wide v0
.end method

.method public final getRelativeSize()Ljava/lang/Double;
    .locals 0

    .line 1
    iget-object p0, p0, Lf81;->Y:Ljava/lang/Double;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getRelativeX()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lf81;->W:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getRelativeY()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lf81;->X:D

    .line 2
    .line 3
    return-wide v0
.end method
