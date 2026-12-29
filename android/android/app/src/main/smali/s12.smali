.class public final Ls12;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Le70;


# static fields
.field public static final X:Ljb0;


# instance fields
.field public final W:Lr12;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Ljb0;

    .line 2
    .line 3
    const/16 v1, 0x12

    .line 4
    .line 5
    invoke-direct {v0, v1}, Ljb0;-><init>(B)V

    .line 6
    .line 7
    .line 8
    sput-object v0, Ls12;->X:Ljb0;

    .line 9
    .line 10
    return-void
.end method

.method public constructor <init>(Lr12;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Ls12;->W:Lr12;

    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final E(Lg70;)Lg70;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lqy3;->e(Le70;Lg70;)Lg70;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public final J(Lf70;)Le70;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lqy3;->a(Le70;Lf70;)Le70;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public final M(Ljava/lang/Object;Lkotlin/jvm/functions/Function2;)Ljava/lang/Object;
    .locals 0

    .line 1
    invoke-interface {p2, p1, p0}, Lkotlin/jvm/functions/Function2;->invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public final getKey()Lf70;
    .locals 0

    .line 1
    sget-object p0, Ls12;->X:Ljb0;

    .line 2
    .line 3
    return-object p0
.end method

.method public final x(Lf70;)Lg70;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lqy3;->d(Le70;Lf70;)Lg70;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method
