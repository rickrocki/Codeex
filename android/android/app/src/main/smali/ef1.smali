.class public final synthetic Lef1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/util/function/BiFunction;


# instance fields
.field public final synthetic a:F

.field public final synthetic b:F


# direct methods
.method public synthetic constructor <init>(FF)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput p1, p0, Lef1;->a:F

    .line 5
    .line 6
    iput p2, p0, Lef1;->b:F

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final apply(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 1

    .line 1
    iget v0, p0, Lef1;->a:F

    .line 2
    .line 3
    iget p0, p0, Lef1;->b:F

    .line 4
    .line 5
    invoke-static {v0, p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore;->a(FFLjava/lang/Object;Ljava/lang/Object;)Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0
.end method
