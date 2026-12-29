.class public final Lco2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lq60;
.implements Lr70;


# instance fields
.field public final W:Lq60;

.field public final X:Lg70;


# direct methods
.method public constructor <init>(Lq60;Lg70;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lco2;->W:Lq60;

    .line 5
    .line 6
    iput-object p2, p0, Lco2;->X:Lg70;

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final getCallerFrame()Lr70;
    .locals 1

    .line 1
    iget-object p0, p0, Lco2;->W:Lq60;

    .line 2
    .line 3
    instance-of v0, p0, Lr70;

    .line 4
    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    check-cast p0, Lr70;

    .line 8
    .line 9
    return-object p0

    .line 10
    :cond_0
    const/4 p0, 0x0

    .line 11
    return-object p0
.end method

.method public final getContext()Lg70;
    .locals 0

    .line 1
    iget-object p0, p0, Lco2;->X:Lg70;

    .line 2
    .line 3
    return-object p0
.end method

.method public final resumeWith(Ljava/lang/Object;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lco2;->W:Lq60;

    .line 2
    .line 3
    invoke-interface {p0, p1}, Lq60;->resumeWith(Ljava/lang/Object;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method
