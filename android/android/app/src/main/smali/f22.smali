.class public final synthetic Lf22;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function3;


# instance fields
.field public final synthetic W:D

.field public final synthetic X:D

.field public final synthetic Y:D


# direct methods
.method public synthetic constructor <init>(DDD)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-wide p1, p0, Lf22;->W:D

    .line 5
    .line 6
    iput-wide p3, p0, Lf22;->X:D

    .line 7
    .line 8
    iput-wide p5, p0, Lf22;->Y:D

    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final a(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 10

    .line 1
    move-object v6, p1

    .line 2
    check-cast v6, Ljava/lang/String;

    .line 3
    .line 4
    check-cast p2, Ljava/lang/Double;

    .line 5
    .line 6
    invoke-virtual {p2}, Ljava/lang/Double;->doubleValue()D

    .line 7
    .line 8
    .line 9
    move-result-wide v7

    .line 10
    move-object v9, p3

    .line 11
    check-cast v9, Ljava/lang/String;

    .line 12
    .line 13
    iget-wide v0, p0, Lf22;->W:D

    .line 14
    .line 15
    iget-wide v2, p0, Lf22;->X:D

    .line 16
    .line 17
    iget-wide v4, p0, Lf22;->Y:D

    .line 18
    .line 19
    invoke-static/range {v0 .. v9}, Lcom/dsh/mobile/PhotoPrepModule;->c(DDDLjava/lang/String;DLjava/lang/String;)Ln13;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    return-object p0
.end method
