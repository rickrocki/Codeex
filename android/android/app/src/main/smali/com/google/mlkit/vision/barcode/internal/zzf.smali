.class public final synthetic Lcom/google/mlkit/vision/barcode/internal/zzf;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lfr2;


# instance fields
.field public final synthetic zza:Lcom/google/mlkit/vision/barcode/internal/zzh;

.field public final synthetic zzb:I

.field public final synthetic zzc:I


# direct methods
.method public synthetic constructor <init>(Lcom/google/mlkit/vision/barcode/internal/zzh;II)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/google/mlkit/vision/barcode/internal/zzf;->zza:Lcom/google/mlkit/vision/barcode/internal/zzh;

    .line 5
    .line 6
    iput p2, p0, Lcom/google/mlkit/vision/barcode/internal/zzf;->zzb:I

    .line 7
    .line 8
    iput p3, p0, Lcom/google/mlkit/vision/barcode/internal/zzf;->zzc:I

    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final then(Ljava/lang/Object;)Ljv2;
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/google/mlkit/vision/barcode/internal/zzf;->zza:Lcom/google/mlkit/vision/barcode/internal/zzh;

    .line 2
    .line 3
    iget v1, p0, Lcom/google/mlkit/vision/barcode/internal/zzf;->zzb:I

    .line 4
    .line 5
    iget p0, p0, Lcom/google/mlkit/vision/barcode/internal/zzf;->zzc:I

    .line 6
    .line 7
    check-cast p1, Ljava/util/List;

    .line 8
    .line 9
    invoke-virtual {v0, v1, p0, p1}, Lcom/google/mlkit/vision/barcode/internal/zzh;->zzd(IILjava/util/List;)Ljv2;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0
.end method
