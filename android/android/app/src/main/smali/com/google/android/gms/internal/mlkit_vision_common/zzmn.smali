.class public final synthetic Lcom/google/android/gms/internal/mlkit_vision_common/zzmn;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Le72;


# instance fields
.field public final synthetic zza:Loz2;


# direct methods
.method public synthetic constructor <init>(Loz2;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/google/android/gms/internal/mlkit_vision_common/zzmn;->zza:Loz2;

    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final get()Ljava/lang/Object;
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/google/android/gms/internal/mlkit_vision_common/zzmn;->zza:Loz2;

    .line 2
    .line 3
    new-instance v0, Lkm0;

    .line 4
    .line 5
    const-string v1, "proto"

    .line 6
    .line 7
    invoke-direct {v0, v1}, Lkm0;-><init>(Ljava/lang/String;)V

    .line 8
    .line 9
    .line 10
    sget-object v1, Lcom/google/android/gms/internal/mlkit_vision_common/zzml;->zza:Lcom/google/android/gms/internal/mlkit_vision_common/zzml;

    .line 11
    .line 12
    check-cast p0, Lhi2;

    .line 13
    .line 14
    invoke-virtual {p0, v0, v1}, Lhi2;->i(Lkm0;Lxy2;)Lpz2;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    return-object p0
.end method
