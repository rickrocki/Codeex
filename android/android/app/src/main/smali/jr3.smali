.class public final Ljr3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Luk3;


# static fields
.field public static final X:Ljr3;


# instance fields
.field public final W:Luk3;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Ljr3;

    .line 2
    .line 3
    invoke-direct {v0}, Ljr3;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Ljr3;->X:Ljr3;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>()V
    .locals 2

    .line 1
    new-instance v0, Lmr3;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    new-instance v1, Lbl3;

    .line 7
    .line 8
    invoke-direct {v1, v0}, Lbl3;-><init>(Ljava/lang/Object;)V

    .line 9
    .line 10
    .line 11
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 12
    .line 13
    .line 14
    invoke-static {v1}, Lf04;->c(Luk3;)Luk3;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    iput-object v0, p0, Ljr3;->W:Luk3;

    .line 19
    .line 20
    return-void
.end method


# virtual methods
.method public final a()Lmr3;
    .locals 0

    .line 1
    iget-object p0, p0, Ljr3;->W:Luk3;

    .line 2
    .line 3
    invoke-interface {p0}, Luk3;->zza()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lmr3;

    .line 8
    .line 9
    return-object p0
.end method

.method public final bridge synthetic zza()Ljava/lang/Object;
    .locals 0

    .line 1
    invoke-virtual {p0}, Ljr3;->a()Lmr3;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method
