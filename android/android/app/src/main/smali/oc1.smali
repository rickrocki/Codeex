.class public final Loc1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lmc1;


# instance fields
.field public final W:I

.field public final X:I

.field public final Y:Ljava/util/HashMap;


# direct methods
.method public constructor <init>(IILjava/util/HashMap;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput p1, p0, Loc1;->W:I

    .line 5
    .line 6
    iput p2, p0, Loc1;->X:I

    .line 7
    .line 8
    iput-object p3, p0, Loc1;->Y:Ljava/util/HashMap;

    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final a()I
    .locals 0

    .line 1
    iget p0, p0, Loc1;->X:I

    .line 2
    .line 3
    return p0
.end method

.method public final b()I
    .locals 0

    .line 1
    iget p0, p0, Loc1;->W:I

    .line 2
    .line 3
    return p0
.end method

.method public final getExtras()Ljava/util/Map;
    .locals 0

    .line 1
    iget-object p0, p0, Loc1;->Y:Ljava/util/HashMap;

    .line 2
    .line 3
    return-object p0
.end method
