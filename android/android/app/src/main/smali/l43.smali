.class public final Ll43;
.super Lqx3;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Ljava/lang/Object;

.field public final b:Lt43;

.field public final c:Lew1;


# direct methods
.method public constructor <init>(Ljava/lang/Object;Lt43;Lew1;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Ll43;->a:Ljava/lang/Object;

    .line 5
    .line 6
    iput-object p2, p0, Ll43;->b:Lt43;

    .line 7
    .line 8
    iput-object p3, p0, Ll43;->c:Lew1;

    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final a()Ljava/lang/Object;
    .locals 0

    .line 1
    iget-object p0, p0, Ll43;->a:Ljava/lang/Object;

    .line 2
    .line 3
    return-object p0
.end method

.method public final c(Ljava/lang/String;Lkotlin/jvm/functions/Function1;)Lqx3;
    .locals 2

    .line 1
    iget-object v0, p0, Ll43;->a:Ljava/lang/Object;

    .line 2
    .line 3
    invoke-interface {p2, v0}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p2

    .line 7
    check-cast p2, Ljava/lang/Boolean;

    .line 8
    .line 9
    invoke-virtual {p2}, Ljava/lang/Boolean;->booleanValue()Z

    .line 10
    .line 11
    .line 12
    move-result p2

    .line 13
    if-eqz p2, :cond_0

    .line 14
    .line 15
    return-object p0

    .line 16
    :cond_0
    new-instance p2, Llq0;

    .line 17
    .line 18
    iget-object v1, p0, Ll43;->c:Lew1;

    .line 19
    .line 20
    iget-object p0, p0, Ll43;->b:Lt43;

    .line 21
    .line 22
    invoke-direct {p2, v0, p1, v1, p0}, Llq0;-><init>(Ljava/lang/Object;Ljava/lang/String;Lew1;Lt43;)V

    .line 23
    .line 24
    .line 25
    return-object p2
.end method
