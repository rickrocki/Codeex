.class public final Landroidx/activity/ImmLeaksCleaner;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lgl1;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    sget-object v0, Lq3;->Y:Lq3;

    .line 2
    .line 3
    new-instance v1, Lxt2;

    .line 4
    .line 5
    invoke-direct {v1, v0}, Lxt2;-><init>(Lsy0;)V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final d(Ljl1;Lwk1;)V
    .locals 0

    .line 1
    sget-object p0, Lwk1;->ON_DESTROY:Lwk1;

    .line 2
    .line 3
    if-eq p2, p0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    const/4 p0, 0x0

    .line 7
    throw p0
.end method
