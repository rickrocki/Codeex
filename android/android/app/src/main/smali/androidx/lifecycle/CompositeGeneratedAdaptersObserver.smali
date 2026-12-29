.class public final Landroidx/lifecycle/CompositeGeneratedAdaptersObserver;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lgl1;


# instance fields
.field public final W:[Le01;


# direct methods
.method public constructor <init>([Le01;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Landroidx/lifecycle/CompositeGeneratedAdaptersObserver;->W:[Le01;

    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final d(Ljl1;Lwk1;)V
    .locals 1

    .line 1
    new-instance p1, Ljava/util/HashMap;

    .line 2
    .line 3
    iget-object p0, p0, Landroidx/lifecycle/CompositeGeneratedAdaptersObserver;->W:[Le01;

    .line 4
    .line 5
    array-length p1, p0

    .line 6
    const/4 p2, 0x0

    .line 7
    const/4 v0, 0x0

    .line 8
    if-gtz p1, :cond_1

    .line 9
    .line 10
    array-length p1, p0

    .line 11
    if-gtz p1, :cond_0

    .line 12
    .line 13
    return-void

    .line 14
    :cond_0
    aget-object p0, p0, v0

    .line 15
    .line 16
    throw p2

    .line 17
    :cond_1
    aget-object p0, p0, v0

    .line 18
    .line 19
    throw p2
.end method
