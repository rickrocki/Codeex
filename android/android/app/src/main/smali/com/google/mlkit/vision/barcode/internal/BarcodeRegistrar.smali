.class public Lcom/google/mlkit/vision/barcode/internal/BarcodeRegistrar;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/google/firebase/components/ComponentRegistrar;


# static fields
.field public static final synthetic zza:I


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public final getComponents()Ljava/util/List;
    .locals 6

    .line 1
    const-class p0, Lcom/google/mlkit/vision/barcode/internal/zzi;

    .line 2
    .line 3
    invoke-static {p0}, Lt30;->a(Ljava/lang/Class;)Lmm;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    new-instance v1, Lyd0;

    .line 8
    .line 9
    const/4 v2, 0x1

    .line 10
    const/4 v3, 0x0

    .line 11
    const-class v4, Lcom/google/mlkit/common/sdkinternal/MlKitContext;

    .line 12
    .line 13
    invoke-direct {v1, v2, v3, v4}, Lyd0;-><init>(IILjava/lang/Class;)V

    .line 14
    .line 15
    .line 16
    invoke-virtual {v0, v1}, Lmm;->b(Lyd0;)V

    .line 17
    .line 18
    .line 19
    new-instance v1, Lcom/google/mlkit/vision/barcode/internal/zzc;

    .line 20
    .line 21
    invoke-direct {v1}, Lcom/google/mlkit/vision/barcode/internal/zzc;-><init>()V

    .line 22
    .line 23
    .line 24
    iput-object v1, v0, Lmm;->d:Ljava/lang/Object;

    .line 25
    .line 26
    invoke-virtual {v0}, Lmm;->c()Lt30;

    .line 27
    .line 28
    .line 29
    move-result-object v0

    .line 30
    const-class v1, Lcom/google/mlkit/vision/barcode/internal/zzg;

    .line 31
    .line 32
    invoke-static {v1}, Lt30;->a(Ljava/lang/Class;)Lmm;

    .line 33
    .line 34
    .line 35
    move-result-object v1

    .line 36
    new-instance v5, Lyd0;

    .line 37
    .line 38
    invoke-direct {v5, v2, v3, p0}, Lyd0;-><init>(IILjava/lang/Class;)V

    .line 39
    .line 40
    .line 41
    invoke-virtual {v1, v5}, Lmm;->b(Lyd0;)V

    .line 42
    .line 43
    .line 44
    new-instance p0, Lyd0;

    .line 45
    .line 46
    const-class v5, Lcom/google/mlkit/common/sdkinternal/ExecutorSelector;

    .line 47
    .line 48
    invoke-direct {p0, v2, v3, v5}, Lyd0;-><init>(IILjava/lang/Class;)V

    .line 49
    .line 50
    .line 51
    invoke-virtual {v1, p0}, Lmm;->b(Lyd0;)V

    .line 52
    .line 53
    .line 54
    new-instance p0, Lyd0;

    .line 55
    .line 56
    invoke-direct {p0, v2, v3, v4}, Lyd0;-><init>(IILjava/lang/Class;)V

    .line 57
    .line 58
    .line 59
    invoke-virtual {v1, p0}, Lmm;->b(Lyd0;)V

    .line 60
    .line 61
    .line 62
    new-instance p0, Lcom/google/mlkit/vision/barcode/internal/zzd;

    .line 63
    .line 64
    invoke-direct {p0}, Lcom/google/mlkit/vision/barcode/internal/zzd;-><init>()V

    .line 65
    .line 66
    .line 67
    iput-object p0, v1, Lmm;->d:Ljava/lang/Object;

    .line 68
    .line 69
    invoke-virtual {v1}, Lmm;->c()Lt30;

    .line 70
    .line 71
    .line 72
    move-result-object p0

    .line 73
    invoke-static {v0, p0}, Lcom/google/android/gms/internal/mlkit_vision_barcode/zzcs;->zzh(Ljava/lang/Object;Ljava/lang/Object;)Lcom/google/android/gms/internal/mlkit_vision_barcode/zzcs;

    .line 74
    .line 75
    .line 76
    move-result-object p0

    .line 77
    return-object p0
.end method
