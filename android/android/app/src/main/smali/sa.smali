.class public final Lsa;
.super Lo20;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final b:Lra;


# direct methods
.method public constructor <init>(Lrj1;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lo20;-><init>(Lrj1;)V

    .line 5
    .line 6
    .line 7
    new-instance v0, Lra;

    .line 8
    .line 9
    invoke-interface {p1}, Lrj1;->getDescriptor()Lak2;

    .line 10
    .line 11
    .line 12
    move-result-object p1

    .line 13
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-direct {v0, p1}, Lcm1;-><init>(Lak2;)V

    .line 17
    .line 18
    .line 19
    iput-object v0, p0, Lsa;->b:Lra;

    .line 20
    .line 21
    return-void
.end method


# virtual methods
.method public final getDescriptor()Lak2;
    .locals 0

    .line 1
    iget-object p0, p0, Lsa;->b:Lra;

    .line 2
    .line 3
    return-object p0
.end method
